package com.hospital.management.service;

import com.hospital.management.dto.PatientDTO;
import com.hospital.management.entity.Patient;
import com.hospital.management.exception.ResourceNotFoundException;
import com.hospital.management.repository.PatientRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class PatientServiceImpl implements PatientService {
    private final PatientRepository repository;

    public PatientServiceImpl(PatientRepository repository) {
        this.repository = repository;
    }

    @Override
    public PatientDTO createPatient(PatientDTO dto) {
        Patient patient = toEntity(dto);
        patient.setPatientId(null);
        return toDTO(repository.save(patient));
    }

    @Override
    public List<PatientDTO> getAllPatients() {
        return repository.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    public PatientDTO getPatientById(Integer id) {
        return toDTO(findPatient(id));
    }

    @Override
    public PatientDTO updatePatient(Integer id, PatientDTO dto) {
        Patient patient = findPatient(id);
        patient.setPatientName(dto.getPatientName());
        patient.setAge(dto.getAge());
        patient.setGender(dto.getGender());
        patient.setAdmissionDate(dto.getAdmissionDate());
        patient.setAilment(dto.getAilment());
        patient.setAssignedDoctor(dto.getAssignedDoctor());
        return toDTO(repository.save(patient));
    }

    @Override
    public void deletePatient(Integer id) {
        repository.delete(findPatient(id));
    }

    @Override
    public List<PatientDTO> getPatientsByAdmissionDates(LocalDate start, LocalDate end) {
        if (start.isAfter(end)) throw new IllegalArgumentException("Start date must be on or before end date");
        return repository.findByAdmissionDateBetween(start, end).stream().map(this::toDTO).toList();
    }

    @Override
    public List<PatientDTO> getPatientsByAilment(String ailment) {
        return repository.findByAilmentContainingIgnoreCase(ailment).stream().map(this::toDTO).toList();
    }

    @Override
    public List<PatientDTO> getPatientsByDoctor(String doctor) {
        return repository.findByAssignedDoctorIgnoreCase(doctor).stream().map(this::toDTO).toList();
    }

    @Override
    public Map<String, Long> getDoctorCounts() {
        return repository.findAll().stream().collect(Collectors.groupingBy(
            Patient::getAssignedDoctor, Collectors.counting()));
    }

    private Patient findPatient(Integer id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Patient not found with ID: " + id));
    }

    private Patient toEntity(PatientDTO dto) {
        Patient p = new Patient();
        p.setPatientName(dto.getPatientName().trim());
        p.setAge(dto.getAge());
        p.setGender(dto.getGender());
        p.setAdmissionDate(dto.getAdmissionDate());
        p.setAilment(dto.getAilment().trim());
        p.setAssignedDoctor(dto.getAssignedDoctor().trim());
        return p;
    }

    private PatientDTO toDTO(Patient p) {
        PatientDTO dto = new PatientDTO();
        dto.setPatientId(p.getPatientId());
        dto.setPatientName(p.getPatientName());
        dto.setAge(p.getAge());
        dto.setGender(p.getGender());
        dto.setAdmissionDate(p.getAdmissionDate());
        dto.setAilment(p.getAilment());
        dto.setAssignedDoctor(p.getAssignedDoctor());
        return dto;
    }
}
