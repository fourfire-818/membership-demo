export default function CancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-zinc-50 dark:from-black dark:to-zinc-900 px-6">
      <div className="w-full max-w-xl rounded-3xl bg-white dark:bg-zinc-950 p-10 shadow-2xl">
        <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
          已取消支付
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          你已取消订阅流程，若要继续请返回首页重新发起支付。
        </p>
      </div>
    </div>
  );
}
