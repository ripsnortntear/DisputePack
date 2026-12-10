import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["bank-of-america-dispute"];

export const Route = createFileRoute("/bank-of-america-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
