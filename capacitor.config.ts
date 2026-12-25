import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.cashflow",
  appName: "Cash Flow",
  webDir: "out",
  server: {
    url: "https://cashflow-app-rho-ten.vercel.app/",
    cleartext: true,
  },
};

export default config;
