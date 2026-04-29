package handlers

import (
	"backend/database"
	"backend/models"

	"github.com/gofiber/fiber/v2"
)

// CreateUser handles POST /api/users.
func CreateUser(c *fiber.Ctx) error {
	input := new(models.CreateUserInput)

	if err := c.BodyParser(input); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body: " + err.Error(),
		})
	}

	if input.Name == "" || input.Email == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Name and Email are required fields",
		})
	}

	user := models.User{
		Name:  input.Name,
		Email: input.Email,
		Age:   input.Age,
	}

	if result := database.DB.Create(&user); result.Error != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to create user: " + result.Error.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"message": "User created successfully",
		"data":    user,
	})
}

// GetUsers handles GET /api/users.
func GetUsers(c *fiber.Ctx) error {
	var users []models.User

	if result := database.DB.Find(&users); result.Error != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to retrieve users",
		})
	}

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"message": "Users retrieved successfully",
		"count":   len(users),
		"data":    users,
	})
}

// GetUser handles GET /api/users/:id.
func GetUser(c *fiber.Ctx) error {
	id := c.Params("id")

	var user models.User
	if result := database.DB.First(&user, id); result.Error != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "User not found with ID: " + id,
		})
	}

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"message": "User retrieved successfully",
		"data":    user,
	})
}

// UpdateUser handles PUT /api/users/:id.
func UpdateUser(c *fiber.Ctx) error {
	id := c.Params("id")

	var user models.User
	if result := database.DB.First(&user, id); result.Error != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "User not found with ID: " + id,
		})
	}

	input := new(models.UpdateUserInput)
	if err := c.BodyParser(input); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body: " + err.Error(),
		})
	}

	updates := map[string]interface{}{}
	if input.Name != ""  { updates["name"]  = input.Name  }
	if input.Email != "" { updates["email"] = input.Email }
	if input.Age != 0    { updates["age"]   = input.Age   }

	database.DB.Model(&user).Updates(updates)

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"message": "User updated successfully",
		"data":    user,
	})
}

// DeleteUser handles DELETE /api/users/:id.
// GORM soft-deletes the record by setting DeletedAt.
func DeleteUser(c *fiber.Ctx) error {
	id := c.Params("id")

	var user models.User
	if result := database.DB.First(&user, id); result.Error != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "User not found with ID: " + id,
		})
	}

	database.DB.Delete(&user)

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"message": "User deleted successfully",
		"data":    fiber.Map{"id": id},
	})
}
