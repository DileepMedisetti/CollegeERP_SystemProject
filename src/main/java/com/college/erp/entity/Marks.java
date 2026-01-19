package com.college.erp.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class Marks {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Student student;

    @ManyToOne
    @JoinColumn(name = "subject_id")
    private Subject subject;

    @Column(name = "internal_marks")
    private Integer internalMarks;

    @Column(name = "external_marks")
    private Integer externalMarks;

    @Column(name = "total")
    private Integer total;

    public Marks() {
    }

    public Marks(Student student, Subject subject, Integer internalMarks, Integer externalMarks) {
        this.student = student;
        this.subject = subject;
        this.internalMarks = internalMarks;
        this.externalMarks = externalMarks;
        this.total = (internalMarks != null ? internalMarks : 0) + (externalMarks != null ? externalMarks : 0);
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public Subject getSubject() {
        return subject;
    }

    public void setSubject(Subject subject) {
        this.subject = subject;
    }

    public Integer getInternalMarks() {
        return internalMarks;
    }

    public void setInternalMarks(Integer internalMarks) {
        this.internalMarks = internalMarks;
        this.total = (internalMarks != null ? internalMarks : 0)
                + (this.externalMarks != null ? this.externalMarks : 0);
    }

    public Integer getExternalMarks() {
        return externalMarks;
    }

    public void setExternalMarks(Integer externalMarks) {
        this.externalMarks = externalMarks;
        this.total = (this.internalMarks != null ? this.internalMarks : 0)
                + (externalMarks != null ? externalMarks : 0);
    }

    public Integer getTotal() {
        return total;
    }

    public void setTotal(Integer total) {
        this.total = total;
    }
}
