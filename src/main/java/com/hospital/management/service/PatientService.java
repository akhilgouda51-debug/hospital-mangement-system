package com.hospital.management.service;

import com.hospital.management.dto.PatientDTO;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public interface PatientService {
    PatientDTO createPatient(PatientDTO dto);
    List<PatientDTO> getAllPatients();
    PatientDTO getPatientById(Integer id);
    PatientDTO updatePatient(Integer id, PatientDTO dto);
    void deletePatient(Integer id);
    List<PatientDTO> getPatientsByAdmissionDates(LocalDate start, LocalDate end);
    List<PatientDTO> getPatientsByAilment(String ailment);
    List<PatientDTO> getPatientsByDoctor(String doctor);
    Map<String, Long> getDoctorCounts();
}
