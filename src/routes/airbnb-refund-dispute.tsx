import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["airbnb-refund-dispute"];

export const Route = createFileRoute("/airbnb-refund-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
