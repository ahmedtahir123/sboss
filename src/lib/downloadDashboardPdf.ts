/**
 * Dashboard → PDF
 *
 * Captures the dashboard content area as a screenshot and saves it as a PDF.
 * Only the content inside the element with id `DASHBOARD_CAPTURE_ID` is captured
 * — the header, side navigation and footer live outside it and are excluded.
 *
 * html2canvas + jspdf are loaded on demand so they stay out of the main bundle.
 */

// Wrapper element (set in DashboardLayout) that contains just the page content.
export const DASHBOARD_CAPTURE_ID = "dashboard-capture";

export type DashboardPage = "market" | "operations" | "wmi" | "ioc";

const PAGE_TITLE: Record<DashboardPage, string> = {
  market: "Market-Intelligence",
  operations: "Operations",
  wmi: "WMI",
  ioc: "IOC",
};

function todayStamp(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

/**
 * Render the dashboard content to a multi-page A4 PDF and trigger a download.
 * Returns the generated file name, or null if the capture target wasn't found.
 */
export async function downloadDashboardPdf(page: DashboardPage): Promise<string | null> {
  const target = document.getElementById(DASHBOARD_CAPTURE_ID);
  if (!target) {
    console.warn(`downloadDashboardPdf: #${DASHBOARD_CAPTURE_ID} not found`);
    return null;
  }

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);

  // Match the page background so transparent areas don't render black.
  const backgroundColor =
    window.getComputedStyle(document.body).backgroundColor || "#ffffff";

  const canvas = await html2canvas(target, {
    scale: 2, // sharper output on hi-dpi
    useCORS: true,
    backgroundColor,
    windowWidth: target.scrollWidth,
    scrollX: 0,
    scrollY: 0,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Fit the screenshot to the page width, paginating down its height.
  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position -= pageHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  const fileName = `CLICK-${PAGE_TITLE[page]}-Report-${todayStamp()}.pdf`;
  pdf.save(fileName);
  return fileName;
}
