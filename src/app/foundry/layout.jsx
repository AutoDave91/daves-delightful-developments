export const metadata = {
    title: "The Foundry Fun | Dave's Delightful Developments",
    description:
        "Ready-to-use Foundry VTT macros synced straight from GitHub. Browse, search, and copy scripts right into your game.",
    openGraph: {
        title: "The Foundry Fun | Dave's Delightful Developments",
        description:
            "Ready-to-use Foundry VTT macros synced straight from GitHub. Browse, search, and copy scripts right into your game.",
        url: "https://www.davesdelightful.dev/foundry",
        siteName: "Dave's Delightful Developments",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "The Foundry Fun | Dave's Delightful Developments",
        description:
            "Ready-to-use Foundry VTT macros synced straight from GitHub. Browse, search, and copy scripts right into your game.",
    },
};

export default function FoundryLayout({ children }) {
    return children;
}