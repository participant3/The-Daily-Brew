import { nextTick, onUnmounted } from "vue";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

const toastContainer = "daily-brew-confirmation";

export function useSuccessToast() {
  onUnmounted(() => toast.clearAll(toastContainer, false));

  return async (message: string, duration: number) => {
    toast.clearAll(toastContainer, false);
    // Toastify clears on Vue's next tick. Wait before creating the new toast.
    await nextTick();

    const navbarBottom =
      document.querySelector(".nav-bar")?.getBoundingClientRect().bottom ?? 0;
    toast.success(message, {
      containerId: toastContainer,
      position: toast.POSITION.TOP_RIGHT,
      autoClose: duration,
      hideProgressBar: true,
      closeButton: false,
      closeOnClick: false,
      pauseOnHover: false,
      pauseOnFocusLoss: false,
      role: "status",
      style: {
        top: `${Math.max(0, navbarBottom) + 16}px`,
        right: "16px",
        left: "auto",
        width: "min(360px, calc(100vw - 32px))",
        zIndex: 9,
      },
    });
  };
}
