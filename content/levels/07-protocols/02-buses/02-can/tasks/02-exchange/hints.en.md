## Direction

Initialization as in the lesson's example, but `CAN->BTR = 5;` without `CAN_BTR_LBKM`: in loopback the node gets its own frame, not the answer.

## Key idea

Bytes 0–3 go into `TDLR`, 4–7 into `TDHR`, low byte first. The identifier is `id << CAN_TI0R_STID_Pos`.

## Near solution

The answer: `RIR >> CAN_RI0R_STID_Pos`, the length `RDTR & CAN_RDT0R_DLC`, the data from `RDLR`/`RDHR`; then `CAN->RF0R |= CAN_RF0R_RFOM0;`.
