export default async function handler(request, response) {
  // Read target URL from environment variables
  const targetUrl = process.env.TARGET_URL;

  if (!targetUrl) {
    console.error("[PING FAILED] Error: TARGET_URL environment variable is not defined.");
    return response.status(500).json({ error: "TARGET_URL environment variable is not defined." });
  }

  try {
    const startTime = Date.now();
    
    // Make the request to the target backend
    const res = await fetch(targetUrl);
    const data = await res.text(); 
    
    const duration = Date.now() - startTime;

    // Log detailed information for Vercel logs
    console.log(`[PING SUCCESS] Status: ${res.status} | Duration: ${duration}ms | Target: ${targetUrl} | Response Summary: ${data.substring(0, 100).replace(/\n/g, '')}`);

    return response.status(200).json({ 
      success: true, 
      status: res.status,
      durationMs: duration,
      target: targetUrl
    });
    
  } catch (error) {
    console.error(`[PING FAILED] Error pinging ${targetUrl}: ${error.message}`);
    
    return response.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
}
