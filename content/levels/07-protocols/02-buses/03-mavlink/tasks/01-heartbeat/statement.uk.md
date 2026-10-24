---
title: "Пакування повідомлення"
---

Заголовок `mav.h` (його не змінюй) описує структуру `Heartbeat` і функцію

```c
size_t pack_heartbeat(uint8_t out[17], const Heartbeat *hb, uint8_t seq, uint8_t sysid, uint8_t compid);
```

Запиши повний кадр MAVLink v1 повідомлення HEARTBEAT (`MSGID` 0, `LEN` 9, `CRC_EXTRA` 50) і поверни його довжину:

- заголовок: `0xFE`, `LEN`, `SEQ`, `SYSID`, `COMPID`, `MSGID`;
- навантаження: `custom_mode` (4 байти, little-endian), `type`, `autopilot`, `base_mode`, `system_status`,
  `mavlink_version` = 3;
- CRC-16/X.25 (як у прикладі уроку, старт 0xFFFF) від байтів з `LEN` до кінця навантаження, потім `CRC_EXTRA`;
  записати молодшим байтом першим.

Прихована програма друкує кадр. Рядок вводу — `seq sysid compid custom_mode type autopilot base_mode status`.

```
1
0 1 1 0 2 3 81 4
```

Відповідь: `fe 09 00 01 01 00 00 00 00 00 02 03 51 04 03 7d dd`
