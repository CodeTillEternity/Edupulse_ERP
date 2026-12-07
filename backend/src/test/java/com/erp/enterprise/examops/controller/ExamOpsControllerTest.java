package com.erp.enterprise.examops.controller;

import com.erp.enterprise.examops.entity.ExamHallTicket;
import com.erp.enterprise.examops.service.ExamOpsService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ExamOpsControllerTest {

    @Mock
    private ExamOpsService service;

    @Test
    void listTickets_returnsOkWithTickets() {
        ExamOpsController controller = new ExamOpsController(service);
        ExamHallTicket ticket = new ExamHallTicket();
        ticket.setTicketCode("HT-999");
        when(service.listHallTickets()).thenReturn(List.of(ticket));

        ResponseEntity<List<ExamHallTicket>> res = controller.listTickets();
        assertThat(res.getStatusCode().value()).isEqualTo(200);
        assertThat(res.getBody()).hasSize(1);
    }
}
