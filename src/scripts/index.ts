const $ = (document.querySelector.bind(document)) as <
    T extends keyof HTMLElementTagNameMap
>(selector: string) 
    => HTMLElementTagNameMap[T]
;

const title = $<"h1">("#title");
title.innerHTML = "Hello World";