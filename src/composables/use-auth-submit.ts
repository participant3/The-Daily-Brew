import { ref } from "vue";

export function useAuthSubmit(
  action: () => Promise<void>,
  failureMessage: string,
) {
  const submitting = ref(false);
  const errorMessage = ref("");

  async function submit() {
    if (submitting.value) return;
    submitting.value = true;
    errorMessage.value = "";

    try {
      await action();
    } catch {
      errorMessage.value = failureMessage;
    } finally {
      submitting.value = false;
    }
  }

  return { submit, submitting, errorMessage };
}
