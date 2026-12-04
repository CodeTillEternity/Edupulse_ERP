package com.edupulse.core.domain.communication.service;

import com.edupulse.core.domain.academic.repository.ExamRepository;
import com.edupulse.core.domain.communication.CommunicationChannel;
import com.edupulse.core.domain.communication.CommunicationLog;
import com.edupulse.core.domain.communication.DeliveryStatus;
import com.edupulse.core.domain.communication.dto.AbsenceAlertRequestDTO;
import com.edupulse.core.domain.communication.dto.CommunicationResponseDTO;
import com.edupulse.core.domain.communication.dto.FeeNoticeRequestDTO;
import com.edupulse.core.domain.communication.repository.CommunicationLogRepository;
import com.edupulse.core.domain.finance.repository.StudentInvoiceRepository;
import com.edupulse.core.domain.operations.repository.TimetableRepository;
import com.edupulse.core.domain.student.Student;
import com.edupulse.core.domain.student.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class CommunicationServiceImplTest {

    @Mock
    private CommunicationLogRepository communicationLogRepository;
    @Mock
    private StudentRepository studentRepository;
    @Mock
    private StudentInvoiceRepository invoiceRepository;
    @Mock
    private ExamRepository examRepository;
    @Mock
    private TimetableRepository timetableRepository;
    @Mock
    private JdbcTemplate jdbcTemplate;

    private CommunicationServiceImpl service;

    @BeforeEach
    void setUp() {
        service = new CommunicationServiceImpl(
                communicationLogRepository,
                studentRepository,
                invoiceRepository,
                examRepository,
                timetableRepository,
                jdbcTemplate
        );
        when(communicationLogRepository.save(any(CommunicationLog.class)))
                .thenAnswer(inv -> inv.getArgument(0));
    }

    @Test
    void normalizeWhatsAppPhone_FormatsIndianNumbers() {
        assertEquals("919829012345", CommunicationServiceImpl.normalizeWhatsAppPhone("9829012345"));
        assertEquals("919829012345", CommunicationServiceImpl.normalizeWhatsAppPhone("09829012345"));
        assertEquals("919829012345", CommunicationServiceImpl.normalizeWhatsAppPhone("+91 98290-12345"));
        assertEquals("", CommunicationServiceImpl.normalizeWhatsAppPhone(null));
    }

    @Test
    void dispatchAbsenceAlerts_ResolvesGuardianPhoneFromDatabase() {
        Student student = new Student();
        student.setId(10L);
        student.setFirstName("Riya");
        student.setLastName("Verma");
        student.setEnrollmentNumber("24CS010");
        student.setEmail("riya@college.edu");

        when(studentRepository.findByIdAndTenantId(10L, "default")).thenReturn(Optional.of(student));
        when(jdbcTemplate.queryForList(contains("FROM guardians"), eq(String.class), any(), any(), any(), any()))
                .thenReturn(List.of("9876543210"));

        AbsenceAlertRequestDTO req = new AbsenceAlertRequestDTO();
        req.setAbsentStudentIds(List.of(10L));

        List<CommunicationResponseDTO> responses = service.dispatchAbsenceAlerts(req);

        assertEquals(1, responses.size());
        assertEquals("9876543210", responses.get(0).getRecipientPhone());
        assertTrue(responses.get(0).getDirectChatLink().startsWith("https://wa.me/919876543210?text="));
    }

    @Test
    void dispatchFeeNotice_LiveModeFailsGracefullyWhenNoPhoneFound() {
        ReflectionTestUtils.setField(service, "whatsappPhoneNumberId", "1234567890");
        ReflectionTestUtils.setField(service, "whatsappApiToken", "live_token_abc");

        FeeNoticeRequestDTO req = new FeeNoticeRequestDTO();
        req.setStudentName("Karan");
        req.setStudentEnrollment("24CS099");
        req.setChannel(CommunicationChannel.WHATSAPP);

        when(jdbcTemplate.queryForList(anyString(), eq(String.class), any(), any(), any(), any()))
                .thenReturn(List.of());

        CommunicationResponseDTO res = service.dispatchFeeNotice(req);

        assertEquals(DeliveryStatus.FAILED, res.getDeliveryStatus());
        assertTrue(res.getGatewayReferenceId().startsWith("NO-PHONE-"));
    }
}
