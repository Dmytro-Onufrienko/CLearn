#include <stdint.h>
#include <stdio.h>
#include "stm32f0xx.h"

static void can_init(void) {
    RCC->APB1ENR |= RCC_APB1ENR_CANEN;
    CAN->MCR = CAN_MCR_INRQ;
    while (!(CAN->MSR & CAN_MSR_INAK)) {}
    CAN->BTR = CAN_BTR_LBKM | 5u;
    CAN->FMR |= CAN_FMR_FINIT;
    CAN->FS1R |= 1;
    CAN->sFilterRegister[0].FR1 = 0;
    CAN->sFilterRegister[0].FR2 = 0;
    CAN->FA1R |= 1;
    CAN->FMR &= ~CAN_FMR_FINIT;
    CAN->MCR &= ~CAN_MCR_INRQ;
    while (CAN->MSR & CAN_MSR_INAK) {}
}

int main(void) {
    can_init();
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        unsigned id, n;
        uint8_t data[8] = { 0 };
        if (scanf("%x %u", &id, &n) != 2 || n > 8) return 1;
        for (unsigned k = 0; k < n; k++) {
            unsigned b;
            if (scanf("%x", &b) != 1) return 1;
            data[k] = (uint8_t)b;
        }
        while (!(CAN->TSR & CAN_TSR_TME0)) {}
        CAN->sTxMailBox[0].TIR = id << CAN_TI0R_STID_Pos;
        CAN->sTxMailBox[0].TDTR = n;
        CAN->sTxMailBox[0].TDLR = data[0] | data[1] << 8 | data[2] << 16 | (uint32_t)data[3] << 24;
        CAN->sTxMailBox[0].TDHR = data[4] | data[5] << 8 | data[6] << 16 | (uint32_t)data[7] << 24;
        CAN->sTxMailBox[0].TIR |= CAN_TI0R_TXRQ;
        while (!(CAN->RF0R & CAN_RF0R_FMP0)) {}
        uint32_t rid = CAN->sFIFOMailBox[0].RIR >> CAN_RI0R_STID_Pos;
        uint32_t dlc = CAN->sFIFOMailBox[0].RDTR & CAN_RDT0R_DLC;
        uint32_t lo = CAN->sFIFOMailBox[0].RDLR, hi = CAN->sFIFOMailBox[0].RDHR;
        CAN->RF0R |= CAN_RF0R_RFOM0;
        printf("reply %03lx:", (unsigned long)rid);
        for (uint32_t k = 0; k < dlc; k++) printf(" %02lx", (unsigned long)((k < 4 ? lo >> (8 * k) : hi >> (8 * (k - 4))) & 0xFF));
        printf("\n");
    }
    return 0;
}
