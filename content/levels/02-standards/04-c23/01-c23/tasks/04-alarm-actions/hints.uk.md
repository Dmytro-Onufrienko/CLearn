## Напрям

Рівні вкладені один в одного: що вищий рівень, то більше дій з початку списку `land beep log`. У `switch` без `break` виконання продовжується в наступну гілку — саме це тут і потрібно.

## Ключова ідея

Постав гілки від найвищого рівня до найнижчого: `default` (3 і більше), `case 2`, `case 1`. Після друку в кожній гілці, крім останньої, — `[[fallthrough]];`. Рівні ≤ 0 обробити до `switch`.

## Майже рішення

`if (level <= 0) { puts("none"); return; } switch (level) { default: printf("land "); [[fallthrough]]; case 2: printf("beep "); [[fallthrough]]; case 1: printf("log\n"); }`
