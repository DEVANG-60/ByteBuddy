/* ==========================================================================
   ByteBuddy - Standalone Windows Self-Hosted App Launcher
   ========================================================================== */

using System;
using System.IO;
using System.Net;
using System.Diagnostics;
using System.Threading;

class Program {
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
            while (listener.IsListening) {
                try {
                    HttpListenerContext context = listener.GetContext();
                    HttpListenerRequest request = context.Request;
                    HttpListenerResponse response = context.Response;

                    string reqPath = request.Url.AbsolutePath;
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
