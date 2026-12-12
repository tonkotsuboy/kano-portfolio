import { metadata as jaMetadata, viewport as jaViewport } from "./(ja)/layout";
import NotFound from "./(ja)/not-found";
import { WithSiteTitle } from "./constants";
import { RootDocument } from "./features/layout/RootDocument/RootDocument";

import type { Metadata, Viewport } from "next";
import type { JSX } from "react";

// global-not-found は root layout を通らずに描画されるため、layout の metadata / viewport を
// ここで引き継ぐ。title.template も適用されないので、サイト名は連結済みで渡す。
export const metadata: Metadata = {
  ...jaMetadata,
  title: `404 - ページが見つかりません${WithSiteTitle}`,
};

export const viewport: Viewport = jaViewport;

export default function GlobalNotFound(): JSX.Element {
  return (
    <RootDocument lang="ja">
      <NotFound />
    </RootDocument>
  );
}
