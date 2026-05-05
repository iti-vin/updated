export default function Loading() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center items-center bg-white bg-opacity-60 z-50">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  );
}
