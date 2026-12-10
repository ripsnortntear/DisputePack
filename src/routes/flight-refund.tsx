import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["flight-refund"];

export const Route = createFileRoute("/flight-refund")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
