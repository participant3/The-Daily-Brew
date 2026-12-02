import { ref } from "vue";
import { login, type DemoSession } from "../services/auth-service";

export function useDemoLogin(
  onSignedIn: (session: DemoSession) => void,
  failureMessage: string,
) {
  const submitting = ref(false);
  const errorMessage = ref("");

  async function submit(username: string, password: string) {
    if (submitting.value) return;
    submitting.value = true;
    errorMessage.value = "";

    try {
      onSignedIn(await login(username, password));
    } catch {
      errorMessage.value = failureMessage;
    } finally {
      submitting.value = false;
    }
  }

  return { submit, submitting, errorMessage };
}
