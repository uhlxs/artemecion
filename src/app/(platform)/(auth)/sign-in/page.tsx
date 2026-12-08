import { AuthPage } from "../_components/auth-page";

export default function Page(props: PageProps<"/sign-in">) {
  return <AuthPage mode="sign-in" searchParams={props.searchParams} />;
}
