import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex items-center justify-center py-6 w-full">
      <SignIn
        appearance={{
          layout: {
            socialButtonsVariant: "blockButton",
            socialButtonsPlacement: "top",
          },
          variables: {
            colorPrimary: "#18181b",
            borderRadius: "0.5rem",
          },
          elements: {
            socialButtonsBlockButton__facebook: "hidden",
            socialButtonsIconButton__facebook: "hidden",
            socialButtonsBlockButton__google: "w-full border border-zinc-200 py-2.5",
            formButtonPrimary: "bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-lg",
            footerAction__securedByClerk: "hidden",
            footerActionLink__securedByClerk: "hidden",
            developmentModeBadge: "hidden",
            footerPages: "hidden",
            footerPagesLink: "hidden",
          },
        }}
      />
    </div>
  );
}
