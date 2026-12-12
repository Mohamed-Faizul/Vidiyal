import Link from "next/link";
import { IconArrow, IconChevron } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="stub">
      <div className="stub-card">
        <span className="stub-logo">
          <img src="/images/logo.png" alt="" width={74} height={74} />
        </span>
        <span className="sec-tag">404</span>
        <h1>Page not found</h1>
        <p>
          This page doesn’t exist — but four decades of rural development do. Head back home or browse our
          programmes.
        </p>
        <div className="stub-actions">
          <Link href="/" className="btn btn-green">
            <IconChevron size={15} style={{ transform: "rotate(90deg)" }} /> Back to home
          </Link>
          <Link href="/work" className="btn btn-outline">
            Our work <IconArrow size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
