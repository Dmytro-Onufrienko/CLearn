## Напрям

`opendir` → `readdir` у циклі → `closedir`. Для кожного запису збери повний шлях і викликай `stat`.

## Ключова ідея

Порядок `readdir` довільний — збери записи в масив і відсортуй `qsort` зі `strcmp`. Тип перевір через `S_ISREG(st.st_mode)`: так відсіються `.`, `..` і `archive`.

## Майже рішення

`snprintf(full, sizeof full, "%s/%s", path, e->d_name); if (stat(full, &st) != 0 || !S_ISREG(st.st_mode)) continue;`
