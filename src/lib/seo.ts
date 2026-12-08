import { type MaybeRefOrGetter, toValue, watchEffect } from "vue";

const DEFAULT_DESCRIPTION =
  "Bamboe Wanadesa, ikon wisata Balikpapan — perpaduan asri hutan bambu dan tenangnya Waduk Manggar.";

function setMetaDescription(description: string) {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');

  if (!tag) {
    tag = document.createElement("meta");
    tag.name = "description";
    document.head.append(tag);
  }

  tag.content = description;
}

export function usePageMeta(
  title: MaybeRefOrGetter<string>,
  description: MaybeRefOrGetter<string | undefined> = undefined,
) {
  watchEffect(() => {
    document.title = toValue(title);
    setMetaDescription(toValue(description) ?? DEFAULT_DESCRIPTION);
  });
}
