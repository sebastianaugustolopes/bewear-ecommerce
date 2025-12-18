import Link from "next/link";

const Logo = () => {
  return (
    <Link href="/" className="flex items-center">
      <span
        className="text-4xl font-black tracking-wide text-black"
        style={{ fontFamily: "var(--font-anton)" }}
      >
        BEWEAR
      </span>
      <span className="ml-1 align-top text-sm font-bold text-black">®</span>
    </Link>
  );
};

export default Logo;
