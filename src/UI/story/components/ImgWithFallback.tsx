import React, { useEffect, useMemo, useState } from "react";

export function ImgWithFallback(props: {
  candidates: string[];        // ✅ 優先順のURL配列
  alt?: string;
  style?: React.CSSProperties;
  className?: string;
  draggable?: boolean;
}) {
  const list = useMemo(() => (props.candidates ?? []).filter(Boolean), [props.candidates]);
  const [i, setI] = useState(0);

  // candidates が変わったら先頭からやり直す
  useEffect(() => { setI(0); }, [list.join("|")]);

  const src = list[i] ?? "";

  return (
    <img
      src={src}
      alt={props.alt ?? ""}
      style={props.style}
      className={props.className}
      draggable={props.draggable}
      onError={() => {
        // 次候補へ
        if (i < list.length - 1) setI(i + 1);
      }}
    />
  );
}
