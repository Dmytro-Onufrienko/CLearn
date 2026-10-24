## Напрям

Збережи копію дескриптора 1 (`dup(1)`), підстав файл на його місце (`dup2(fd, 1)`), після `fn()` поверни збережений.

## Ключова ідея

`printf` пише в буфер `stdio`, а не одразу в дескриптор. Перед кожною зміною дескриптора 1 — `fflush(stdout)`, інакше рядки потраплять не туди.

## Майже рішення

`fflush(stdout); int saved = dup(1); int fd = open(path, O_WRONLY | O_CREAT | O_TRUNC, 0644); dup2(fd, 1); close(fd); fn(); fflush(stdout); dup2(saved, 1); close(saved);`
