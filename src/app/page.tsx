import fs from "node:fs";
import path from "node:path";
import Site from "@/components/Site";

// The CV button becomes a real download the moment the PDF exists in /public.
// Until then the site shows the honest "Request CV" fallback.
function resumeIsReady() {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "Gimshan_Resume.pdf"));
  } catch {
    return false;
  }
}

export default function Page() {
  return <Site resumeReady={resumeIsReady()} />;
}
