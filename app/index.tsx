import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";

// --- Interfaces ---
interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
}

const ExpenseTracker: React.FC = () => {
  // --- State Management ---
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<string>(""); 

  useEffect(() => {
    if( expenses.length > 0) {
      console.log("Expenses updated:", expenses);
      console.log("Current Expenses Count:", expenses.length);
      console.log("Total Amount Spent:", calculateTotalExpenses().toFixed(2));
    } else {
      console.log("No expenses added yet.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [expenses]); // Log expenses whenever they change
  // --- Handlers --- 
  const addExpense = (): void => {
    if (description.trim() === "" || amount.trim() === "") {
      Alert.alert("Error", "Please enter both description and amount.");
      return;
    }

    const newAmount = parseFloat(amount);
    if (isNaN(newAmount) || newAmount <= 0) {
      Alert.alert(
        "Error",
        "Please enter a valid positive number for the amount."
      );
      return;
    }

    const newExpense: Expense = {
      id: Math.random().toString(), // Simple unique ID for now
      description: description.trim(),
      amount: newAmount,
      date: new Date().toLocaleDateString(), // Add current date
    };

    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
    setDescription("");
    setAmount("");
  };

  const deleteExpense = (id: string): void => {
    Alert.alert(
      "Delete Expense",
      "Are you sure you want to delete this expense?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: () => {
            setExpenses((prevExpenses) =>
              prevExpenses.filter((expense) => expense.id !== id)
            );
          },
          style: "destructive",
        },
      ],
      { cancelable: true }
    );
  };

     

  const renderExpenseItem = ({
    item,
  }: {
    item: Expense;
  }): React.ReactElement => (
    <View style={styles.expenseItem}>
      <View>
        <Text style={styles.expenseDescription}>{item.description}</Text>
        <Text style={styles.expenseDate}>{item.date}</Text>
      </View>
      <Text style={styles.expenseAmount}>${item.amount.toFixed(2)}</Text>
      <TouchableOpacity
        onPress={() => deleteExpense(item.id)}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteButtonText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  const calculateTotalExpenses = (): number => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  };

  // --- Render ---
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense Tracker</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Expense Description"
          value={description}
          onChangeText={setDescription}
        />
        <TextInput
          style={styles.input}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        <Button title="Add Expense" onPress={addExpense} color="#6200EE" />
      </View>

      <Text style={styles.totalExpenses}>
        Total Expenses: ${calculateTotalExpenses().toFixed(2)}
      </Text>

      {expenses.length === 0 ? (
        <Text style={styles.noExpensesText}>No expenses added yet.</Text>
      ) : (
        <FlatList
          data={expenses}
          renderItem={renderExpenseItem}
          keyExtractor={(item) => item.id}
          style={styles.list}
          contentContainerStyle={styles.listContentContainer}
        />
      )}
    </View>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#212121", // Dark background
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 60, // Adjust for status bar
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#fefefe", // Light color for contrast
    textShadowColor: "#000", // Subtle shadow for better readability
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  inputContainer: {
    marginBottom: 25,
    backgroundColor: "#fefefe", // Light background for input area
    padding: 15,
    borderRadius: 10,
    elevation: 10, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  input: {
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#fefefe",
  },
  totalExpenses: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#007AFF", // A nice blue for total
  },
  list: {
    flex: 1,
    width: "100%",
    backgroundColor: "#f0f0f0", // Light background for the list
    borderRadius: 10, // Rounded corners for the list
    padding: 10,
    marginTop: 10,
  },
  listContentContainer: {
    paddingBottom: 20, // Add some padding at the bottom of the list
    paddingHorizontal: 10, // Add horizontal padding for better spacing
    flexGrow: 1, // Ensure the list takes up available space
    justifyContent: "flex-start", // Align items to the start
    alignItems: "stretch", // Ensure items stretch to fill the width
    backgroundColor: "#f0f0f0", // Ensure the list background matches
    borderRadius: 10, // Rounded corners for the list
    shadowColor: "#000", // Shadow for the list
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2.22, // Subtle shadow for depth
    elevation: 1, // Elevation for Android
    marginTop: 10, // Space above the list
    marginBottom: 20, // Space below the list
    paddingVertical: 10, // Vertical padding for the list
    borderWidth: 1, // Border for the list
    borderColor: "#ddd", // Light border color
    flexDirection: "column", // Ensure items are stacked vertically
    gap: 10, // Space between items
    paddingTop: 10, // Padding at the top of the list
    // paddingBottom: 10, // Padding at the bottom of the list (removed duplicate)
  },
  expenseItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2.22,
  },
  expenseDescription: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  expenseDate: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
  expenseAmount: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#28a745", // Green for amount
    position: "relative", // Position relative for delete button alignment
    paddingRight: 40, // Space for delete button
    textAlign: "right", // Align amount to the right
    flex: 1, // Allow the amount to take available space
    minWidth: 80, // Minimum width for the amount text
  },
  deleteButton: {
    backgroundColor: "#FF4D4D", // Red for delete
    borderRadius: 20,
    width: 3,
    height: 3,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1, // Elevation for Android
    position: "absolute",
    right: 1,
    top: "50%",
    zIndex: 1, // Ensure delete button is on top
    padding: 5, // Padding for better touch area
    minWidth: 30, // Minimum width for the button
    minHeight: 30, // Minimum height for the button
    alignSelf: "flex-start", // Align to the start of the item
    flexDirection: "row", // Ensure text is centered
    borderWidth: 1, // Add border for better visibility
    borderColor: "#fff", // White border for contrast
    paddingHorizontal: 5, // Horizontal padding for the button
    paddingVertical: 2, // Vertical padding for the button
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    textShadowColor: "#000", // Subtle shadow for better readability
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    paddingHorizontal: 5, // Padding for better touch area
    paddingVertical: 2, // Padding for better touch area
    minWidth: 30, // Minimum width for the text
    minHeight: 30, // Minimum height for the text
    alignSelf: "center", // Center the text within the button
    flexDirection: "row", // Ensure text is centered
    justifyContent: "center", // Center the text within the button
    alignItems: "center", // Center the text vertically
    borderRadius: 15, // Rounded corners for the delete button
  },
  noExpensesText: {
    textAlign: "center",
    fontSize: 18,
    color: "#666",
    marginTop: 30,
    marginBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#f9f9f9", // Light background for no expenses text
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: "#000", // Shadow for no expenses text
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1, // Elevation for Android
    borderWidth: 1, // Border for no expenses text
    borderColor: "#ddd", // Light border color
    marginHorizontal: 20, // Horizontal margin for spacing
    fontStyle: "normal", // Normal style for no expenses text
    textShadowColor: "#000", // Subtle shadow for better readability
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    fontWeight: "500", // Semi-bold for emphasis
    lineHeight: 24, // Line height for better readability
    letterSpacing: 0.5, // Slight letter spacing for clarity
    fontFamily: "Arial", // Use a common font for consistency
    textTransform: "none", // No text transformation
  },
    
  
});

export default ExpenseTracker;
