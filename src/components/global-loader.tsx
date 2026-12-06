import logo from "@/assets/logo.png";

export default function GlobalLoader() {
  return (
    <div className="flex h-[100vh] w-[100vw] flex-col items-center justify-center">
      <div className="felx mb-15 animate-bounce items-center gap-4">
        <img src={logo} alt="한입 로그 서비스의 로고" className="w-10" />
        <div className="text-2xl font-bold">한입 로그</div>
      </div>
    </div>
  );
}
