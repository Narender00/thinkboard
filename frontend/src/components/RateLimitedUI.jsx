import { ZapIcon } from "lucide-react";

const RateLimitedUI = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-lg transition-all duration-300 hover:shadow-xl mt-4">
        <div className="flex flex-col md:flex-row items-center p-8 gap-6">
          <div className="flex-shrink-0 bg-[#0066CC]/10 p-6 rounded-full animate-pulse">
            <ZapIcon className="size-12 text-[#0066CC]" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-3">
            <h3 className="text-2xl font-semibold text-[#1D1D1F]">Rate Limit Reached</h3>
            <p className="text-[#424245] text-lg">
              You've made too many requests in a short period. Please wait a moment.
            </p>
            <p className="text-[#86868B]">
              Try again in a few seconds for the best experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RateLimitedUI;
