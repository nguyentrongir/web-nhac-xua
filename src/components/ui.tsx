import Link from "next/link";

export function Box({
  title,
  extra,
  children,
}: {
  title: string;
  extra?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="box">
      <h2 className="box-title">
        <span>{title}</span>
        {extra ? <span className="box-extra">{extra}</span> : null}
      </h2>
      <div className="box-body">{children}</div>
    </section>
  );
}

export function Crumb({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <div className="crumb">
      <Link href="/">Trang chủ</Link>
      {items.map((item) => (
        <span key={item.label}>
          {" » "}
          {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
        </span>
      ))}
    </div>
  );
}

export function Cover({
  hue,
  title,
  size = 72,
}: {
  hue: number;
  title: string;
  size?: number;
}) {
  return (
    <div
      className="cover"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(155deg, hsl(${hue} 72% 58%), hsl(${hue} 55% 28%))`,
      }}
    >
      {size >= 72 ? <span>{title}</span> : null}
    </div>
  );
}
