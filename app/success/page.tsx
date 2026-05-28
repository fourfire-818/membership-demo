export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-zinc-50 dark:from-black dark:to-zinc-900 px-6">
      <div className="w-full max-w-xl rounded-3xl bg-white dark:bg-zinc-950 p-10 shadow-2xl">
        <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
          订阅成功
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          感谢你的订阅，接下来你可以继续使用英语回译训练系统提升表达能力。
        </p>
      </div>
    </div>
  );
}
