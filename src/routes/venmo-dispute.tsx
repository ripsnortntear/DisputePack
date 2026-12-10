import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["venmo-dispute"];

export const Route = createFileRoute("/venmo-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
