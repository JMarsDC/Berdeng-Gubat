package com.berdenggubat.backend.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userId;

    private String firstName;
    private String lastName;

    @Column(unique = true, nullable = false)
    private String email;

    private String contactNo;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;   // plain text

    private String role;       // USER, ADMIN, ORGANIZATION
    private String status;     // ACTIVE, DISABLED

    // TODO: Uncomment once Red dev creates TreeTracker with @OneToOne @JoinColumn(name = "user_id")
    // (also add: import com.fasterxml.jackson.annotation.JsonIgnore;)
    // @JsonIgnore
    // @OneToOne(mappedBy = "user")
    // private TreeTracker treeTracker;

    // TODO: Uncomment together with the field above
    // public TreeTracker getTreeTracker() { return treeTracker; }
    // public void setTreeTracker(TreeTracker treeTracker) { this.treeTracker = treeTracker; }

    public User() {}

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getContactNo() {
        return contactNo;
    }

    public void setContactNo(String contactNo) {
        this.contactNo = contactNo;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
