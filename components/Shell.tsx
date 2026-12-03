import Header from "./Header";
import Footer from "./Footer";
import Banner from "./Banner";
export default function Shell({ children }: { children: React.ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /><Banner /></>);
}
