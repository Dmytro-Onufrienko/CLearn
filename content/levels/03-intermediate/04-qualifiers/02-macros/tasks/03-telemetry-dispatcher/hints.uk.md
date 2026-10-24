## Напрям

Стан: динамічний масив датчиків (порядок реєстрації), хеш-таблиця номерів у цьому масиві (відкрита адресація, степінь двійки, збільшення вдвічі при заповненні наполовину), кільце тривог з `head` і `count`.

## Ключова ідея

`static enum td_error (*const HANDLERS[])(Dispatcher *, const Packet *) = { on_register, on_reading, on_reset };` і перевірка `p->type < 3` перед викликом. Тексти помилок — `#define X(name, text) text,` з `TD_ERRORS(X)`.

## Майже рішення

Кільце з витісненням: `if (count < CAP) alerts[(head + count++) % CAP] = a; else { alerts[head] = a; head = (head + 1) % CAP; }`. Збільшуючи хеш-таблицю, переклади всі номери в нову.
