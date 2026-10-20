# Market research: embedded C in Ukrainian defense tech

Snapshot date: 2026-10-20. Repeated at Gate 0 as required by the source prompt §3. Job boards change daily; this is a sample, not a census.

## Sources

| Source | What was read | Date |
|---|---|---|
| [DOU, category Embedded](https://jobs.dou.ua/vacancies/?category=Embedded) | 20 newest vacancies (titles, companies, short descriptions) | 2026-10-20 |
| [DOU, search "STM32"](https://jobs.dou.ua/vacancies/?search=STM32) | 2 vacancies | 2026-10-20 |
| [Djinni, keyword Embedded](https://djinni.co/jobs/?primary_keyword=Embedded) | 15 newest vacancies, 9 defense/UAV/radio with requirements | 2026-10-20 |
| [Vyriy Industries, Middle Embedded (C++)](https://jobs.dou.ua/companies/vyriy-drone/vacancies/325547/) | requirements (vacancy inactive) | 2026-10 |
| [Frontline Robotics, Embedded developer](https://www.dreamworkhq.com/job/74fd830e-692e-46ff-bd70-3148917058b3) | requirements | 2026 |
| [Under NDA, Embedded developer](https://www.dreamworkhq.com/job/9e17129e-ea3b-4507-ab26-ab4f450eb530) | requirements | 2026 |
| [Kara Dag Technologies, Embedded Engineer (STM32)](https://freehire.me/jobs/embedded-engineer-stm32-kara-dag-technologies-ofcfk2qs) | requirements | 2026 |
| [ArmyInform, C/C++ Embedded developer (STM32)](https://armyinform.com.ua/job_zsu/c-c-embedded-developer-stm32/) | requirements (Navy) | 2026 |

## Observations

Defense-related share: on DOU, 11 of the 20 newest Embedded vacancies are defense, UAV, EW or radio (NEROS, DroneOps, CORE Team, NORDA Dynamics, Everstar ×4, D1, Buntar Aerospace, 81st Air Assault Brigade, flight-control NDA). On Djinni, 9 of 15.

Requirements seen across the defense vacancies with visible text (Djinni 9 + 5 individual pages):

| Topic | Seen in | Notes |
|---|---|---|
| C and C/C++ | all | "C/C++" is the norm; pure C++ roles (video, Jetson) exist |
| STM32 (HAL/LL, CMSIS) | 8 | still the dominant MCU |
| UART / SPI / I2C | 8 | always together |
| CAN | 6 | DroneCAN mentioned once |
| RTOS (generic), FreeRTOS, Zephyr, ChibiOS | 6 | "RTOS" mostly generic; Zephyr and ChibiOS named once each |
| Embedded Linux (Raspberry Pi, Jetson, Yocto/Buildroot, drivers) | 7 | stronger than in the original prompt's snapshot |
| DMA, ADC | 2 | |
| ESP32 | 2 | |
| MAVLink, ArduPilot, Betaflight/INAV | 3 | as "plus" |
| SDR, LoRa/LTE/802.11, jam-resistant links | 3 | radio roles |
| JTAG/SWD, debugging | 2 | |
| Video (GStreamer, FFmpeg, H.264) | 3 | C++ video roles, out of scope |
| Rust | 2 | as alternative to C/C++ |
| Python, Bash | 4 | scripting around firmware |
| Experience | 2–8 years | typically 3+ |

## Delta vs the original snapshot (prompt §3)

1. Confirmed: STM32, UART/SPI/I2C/CAN, RTOS, C/C++, MAVLink/ArduPilot as plus, SWD/JTAG.
2. Embedded Linux is more frequent than the prompt implied (Raspberry Pi, Jetson, Yocto/Buildroot, kernel/user-space drivers). Several roles are Linux-only.
3. C++ appears as often as C in titles ("C/C++"); still, MCU firmware roles are C-first.
4. FreeRTOS is rarely named explicitly; "RTOS" is generic, Zephyr appears.
5. No new MCU family displaced STM32. RP2040 was not mentioned in this sample.

## Conclusion

The curriculum in `spec.md` §10 matches the market; it stays unchanged (owner decision, 2026-10-20). The research confirms the choice of STM32 as the emulated MCU family (`plan.md` §1.2).
