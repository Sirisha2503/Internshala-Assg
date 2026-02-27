const MobileFrame = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] h-[844px] max-h-[92vh] bg-white rounded-[28px] shadow-2xl overflow-y-auto border border-gray-200">
        <div className="h-full">{children}</div>
      </div>
    </div>
  );
}
export default MobileFrame;