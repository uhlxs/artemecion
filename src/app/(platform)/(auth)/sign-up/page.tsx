import { AuthPage } from "../_components/auth-page";

export default function Page(props: PageProps<"/sign-up">) {
  return <AuthPage mode="sign-up" searchParams={props.searchParams} />;
}
