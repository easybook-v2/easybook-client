/**
 * 글자를 클립보드에 복사한다. 성공하면 true.
 * Clipboard API 가 없거나(비보안 컨텍스트 등) 거절되면 예전 방식(execCommand)으로 한 번 더 시도한다.
 */
export const copyText = async (text: string): Promise<boolean> => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 권한 거절 등: 아래 대체 방식으로 넘어간다
    }
  }
  return copyWithTextarea(text);
};

const copyWithTextarea = (text: string): boolean => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
};
