import {
  createSafeActionClient,
  DEFAULT_SERVER_ERROR_MESSAGE,
} from "next-safe-action";

import { getSession } from "@/server/session";

export const actionClient = createSafeActionClient({
  handleServerError(e) {
    console.error("Action Error: ", e.message);

    return DEFAULT_SERVER_ERROR_MESSAGE;
  },
});

export const authActionClient = actionClient.use(async ({ next }) => {
  const session = await getSession();
  if (!session) {
    throw new Error("Unauthorized");
  }

  return next({ ctx: { userId: session.user.id } });
});
