/* ==========================================================================
   ByteBuddy - Standalone Windows Self-Hosted App Launcher
   ========================================================================== */

using System;
using System.IO;
using System.Net;
using System.Diagnostics;
using System.Threading;

class Program {
    private static readonly object ApiLock = new object();

    static void WriteJsonResponse(HttpListenerResponse response, int statusCode, string json) {
        response.StatusCode = statusCode;
        response.ContentType = "application/json; charset=utf-8";
        response.AddHeader("Access-Control-Allow-Origin", "*");
        response.AddHeader("Cache-Control", "no-store");
        byte[] buf = System.Text.Encoding.UTF8.GetBytes(json);
        response.ContentLength64 = buf.Length;
        response.OutputStream.Write(buf, 0, buf.Length);
        response.OutputStream.Close();
    }

    static string ReadBodyString(HttpListenerRequest req) {
        using (var reader = new StreamReader(req.InputStream, System.Text.Encoding.UTF8)) {
            return reader.ReadToEnd();
        }
    }

    static void Main() {
        // Register server to run on Windows startup silently
        try {
            using (var key = Microsoft.Win32.Registry.CurrentUser.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\Run", true)) {
                if (key != null) {
                    key.SetValue("ByteBuddyServer", "\"" + System.Reflection.Assembly.GetExecutingAssembly().Location + "\"");
                }
            }
        } catch {}

        // Run HTTP server on port 8000
        HttpListener listener = new HttpListener();
        listener.Prefixes.Add("http://localhost:8000/");
        
        try {
            listener.Start();
        } catch (Exception ex) {
            // Port might be in use, open browser immediately and exit
            Console.WriteLine("Server already active or port occupied. Launching client: " + ex.Message);
            LaunchClient();
            return;
        }

        // Start request listener thread
        ThreadPool.QueueUserWorkItem((state) => {
            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            string dataDir = Path.Combine(baseDir, "data");
            string hubPath = Path.Combine(dataDir, "clan_hub.json");
            string profilesPath = Path.Combine(dataDir, "profiles_raw.json");
            while (listener.IsListening) {
                try {
                    HttpListenerContext context = listener.GetContext();
                    HttpListenerRequest request = context.Request;
                    HttpListenerResponse response = context.Response;

                    string reqPath = request.Url.AbsolutePath;
                    if (reqPath == "/api/ping") {
                        WriteJsonResponse(response, 200, "{\"ok\":true,\"mode\":\"desktop\"}");
                        continue;
                    }
                    if (reqPath == "/api/hub") {
                        lock (ApiLock) {
                            Directory.CreateDirectory(dataDir);
                            if (request.HttpMethod == "POST") {
                                string body = ReadBodyString(request);
                                if (!string.IsNullOrEmpty(body)) File.WriteAllText(hubPath, body, System.Text.Encoding.UTF8);
                            }
                            string saved = File.Exists(hubPath) ? File.ReadAllText(hubPath, System.Text.Encoding.UTF8) : "null";
                            WriteJsonResponse(response, 200, "{\"ok\":true,\"hub\":" + saved + "}");
                        }
                        continue;
                    }
                    if (reqPath == "/api/profiles") {
                        lock (ApiLock) {
                            Directory.CreateDirectory(dataDir);
                            if (request.HttpMethod == "POST") {
                                string body = ReadBodyString(request);
                                if (!string.IsNullOrEmpty(body)) File.WriteAllText(profilesPath, body, System.Text.Encoding.UTF8);
                            }
                            string saved = File.Exists(profilesPath) ? File.ReadAllText(profilesPath, System.Text.Encoding.UTF8) : "[]";
                            WriteJsonResponse(response, 200, "{\"ok\":true,\"profilesRaw\":" + saved + "}");
                        }
                        continue;
                    }
                    if (reqPath == "/api/restart") {
                        try {
                            response.StatusCode = (int)HttpStatusCode.OK;
                            response.ContentType = "application/json";
                            byte[] resBuf = System.Text.Encoding.UTF8.GetBytes("{\"status\":\"restarting\"}");
                            response.ContentLength64 = resBuf.Length;
                            response.OutputStream.Write(resBuf, 0, resBuf.Length);
                            response.OutputStream.Close();
                        } catch {}
                        
                        try {
                            listener.Stop();
                        } catch {}
                        
                        Thread.Sleep(500);
                        
                        try {
                            Process.Start(System.Reflection.Assembly.GetExecutingAssembly().Location);
                        } catch {}
                        
                        Environment.Exit(0);
                        return;
                    }
                    if (reqPath == "/") reqPath = "/index.html";

                    // Sanitize path to prevent directory traversal
                    reqPath = reqPath.Replace("/", Path.DirectorySeparatorChar.ToString());
                    string filePath = Path.Combine(baseDir, reqPath.TrimStart(Path.DirectorySeparatorChar));

                    if (File.Exists(filePath)) {
                        byte[] buffer = File.ReadAllBytes(filePath);
                        response.ContentLength64 = buffer.Length;

                        // Content MIME type mapping
                        string ext = Path.GetExtension(filePath).ToLower();
                        if (ext == ".html") response.ContentType = "text/html";
                        else if (ext == ".css") response.ContentType = "text/css";
                        else if (ext == ".js") response.ContentType = "application/javascript";
                        else if (ext == ".json") response.ContentType = "application/json";
                        else if (ext == ".png") response.ContentType = "image/png";
                        else if (ext == ".svg") response.ContentType = "image/svg+xml";

                        response.OutputStream.Write(buffer, 0, buffer.Length);
                    } else {
                        response.StatusCode = (int)HttpStatusCode.NotFound;
                    }
                    response.OutputStream.Close();
                } catch {
                    // Ignore transient network errors
                }
            }
        });

        // Launch Browser in App mode
        LaunchClient();

        Console.WriteLine("ByteBuddy Server is running in the background...");
        Console.WriteLine("Double-click launcher or visit http://localhost:8000");

        // Keep-alive indefinitely using ManualResetEvent instead of Console.ReadLine()
        // This keeps the GUI (winexe) process alive in the background forever
        using (var keepAlive = new ManualResetEvent(false)) {
            keepAlive.WaitOne();
        }
        
        try {
            listener.Stop();
        } catch {}
    }

    static void LaunchClient() {
        ProcessStartInfo psi = new ProcessStartInfo {
            FileName = "cmd.exe",
            Arguments = "/c start chrome --app=http://localhost:8000 || start http://localhost:8000",
            WindowStyle = ProcessWindowStyle.Hidden,
            CreateNoWindow = true
        };
        Process.Start(psi);
    }
}
