## Напрям

`/proc/meminfo` — рядки `Назва:   число kB`: читай `fgets` і пробуй `sscanf(line, "MemTotal: %ld kB", &kb)` — для інших рядків він поверне 0.

## Ключова ідея

У `/proc/<pid>/stat` ім'я в дужках може містити що завгодно, крім кінця рядка. Остання `)` у рядку — точно кінець імені: `strrchr(line, ')')`, а стан — через пробіл після неї.

## Майже рішення

`snprintf(path, sizeof path, "/proc/%d/stat", pid); f = fopen(path, "r"); if (!f) return '?'; fgets(line, …); p = strrchr(line, ')'); return p[2];`
