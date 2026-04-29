package models

import "gorm.io/gorm"

// User represents the user entity persisted in the database.
// gorm.Model embeds ID, CreatedAt, UpdatedAt, and DeletedAt.
type User struct {
	gorm.Model
	Name  string `json:"name"  gorm:"not null"`
	Email string `json:"email" gorm:"uniqueIndex;not null"`
	Age   int    `json:"age"`
}

// CreateUserInput defines the expected JSON body for creating a user.
type CreateUserInput struct {
	Name  string `json:"name"  validate:"required"`
	Email string `json:"email" validate:"required"`
	Age   int    `json:"age"`
}

// UpdateUserInput defines the expected JSON body for updating a user.
// All fields are optional — only provided fields will be updated.
type UpdateUserInput struct {
	Name  string `json:"name"`
	Email string `json:"email"`
	Age   int    `json:"age"`
}
