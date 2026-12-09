interface ToastProps {
  /** null 이면 아무것도 보이지 않는다 */
  message: string | null;
  onDismiss: () => void;
}

// 화면 위쪽에 잠깐 떴다 사라지는 안내.
// 알림 영역(role="status")은 항상 있어야 스크린 리더가 나중에 생기는 문구를 읽어 준다.
// 눌러서 바로 닫을 수 있고, 움직임 줄이기 설정에서는 애니메이션 없이 나타난다.
export const Toast = ({ message, onDismiss }: ToastProps) => (
  <div
    role="status"
    aria-live="polite"
    className="pointer-events-none fixed inset-x-0 top-[calc(var(--header-height)+0.75rem)] z-50 flex justify-center px-4"
  >
    {message && (
      <button
        type="button"
        onClick={onDismiss}
        className="animate-toastIn pointer-events-auto max-w-md break-keep rounded-xl bg-slate-900 px-5 py-3 text-center text-[15px] font-medium leading-6 text-white shadow-lg ring-1 ring-white/10"
      >
        {message}
        <span className="sr-only"> (누르면 닫혀요)</span>
      </button>
    )}
  </div>
);
