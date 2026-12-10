import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["gym-membership-chargeback"];

export const Route = createFileRoute("/gym-membership-chargeback")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
