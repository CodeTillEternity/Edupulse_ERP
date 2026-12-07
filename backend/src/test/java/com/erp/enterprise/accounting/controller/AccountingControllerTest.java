package com.erp.enterprise.accounting.controller;

import com.erp.enterprise.accounting.entity.GlAccount;
import com.erp.enterprise.accounting.service.AccountingService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AccountingControllerTest {

    @Mock
    private AccountingService service;

    @Test
    void listAccounts_returnsOkWithAccounts() {
        AccountingController controller = new AccountingController(service);
        GlAccount cash = new GlAccount();
        cash.setAccountCode("1001");
        when(service.listAccounts()).thenReturn(List.of(cash));

        ResponseEntity<List<GlAccount>> res = controller.listAccounts();
        assertThat(res.getStatusCode().value()).isEqualTo(200);
        assertThat(res.getBody()).hasSize(1);
    }
}
