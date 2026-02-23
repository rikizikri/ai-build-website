#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime, timedelta

class IkanBakarAlinAPITester:
    def __init__(self, base_url="https://ikan-bakar-alin.preview.emergentagent.com"):
        self.base_url = f"{base_url}/api"
        self.token = None
        self.test_user_id = None
        self.test_menu_id = None
        self.test_reservation_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test_result(self, test_name, success, message, response_data=None):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": test_name,
            "status": "PASS" if success else "FAIL",
            "message": message,
            "response_data": response_data
        }
        self.test_results.append(result)
        
        status_icon = "✅" if success else "❌"
        print(f"{status_icon} {test_name}: {message}")

    def make_request(self, method, endpoint, data=None, auth_required=False):
        """Make HTTP request with error handling"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if auth_required and self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)
            
            return response
        except Exception as e:
            print(f"Request error: {str(e)}")
            return None

    def test_api_root(self):
        """Test API root endpoint"""
        response = self.make_request('GET', '')
        if response and response.status_code == 200:
            data = response.json()
            success = "Ikan Bakar Alin" in data.get("message", "")
            message = f"Status: {response.status_code}, Response: {data}"
            self.log_test_result("API Root", success, message, data)
            return success
        else:
            self.log_test_result("API Root", False, f"Failed - Status: {response.status_code if response else 'No response'}")
            return False

    def test_seed_data(self):
        """Test seed data endpoint"""
        response = self.make_request('POST', 'seed')
        if response and response.status_code == 200:
            data = response.json()
            success = "seeded" in data.get("message", "").lower()
            message = f"Status: {response.status_code}, Message: {data.get('message')}"
            self.log_test_result("Seed Data", success, message, data)
            return success
        else:
            self.log_test_result("Seed Data", False, f"Failed - Status: {response.status_code if response else 'No response'}")
            return False

    def test_register_admin(self):
        """Test admin registration"""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        test_data = {
            "email": f"test_admin_{timestamp}@example.com",
            "password": "TestAdmin123!",
            "name": f"Test Admin {timestamp}"
        }
        
        response = self.make_request('POST', 'auth/register', test_data)
        if response and response.status_code == 200:
            data = response.json()
            if "token" in data and "user" in data:
                self.token = data["token"]
                self.test_user_id = data["user"]["id"]
                self.log_test_result("Admin Registration", True, f"Registered successfully: {data['user']['email']}", data["user"])
                return True
        
        self.log_test_result("Admin Registration", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_login_admin(self):
        """Test admin login with registered credentials"""
        if not self.test_user_id:
            self.log_test_result("Admin Login", False, "Skipped - No registered user")
            return False
            
        # Extract email from registration
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        login_data = {
            "email": f"test_admin_{timestamp}@example.com",
            "password": "TestAdmin123!"
        }
        
        response = self.make_request('POST', 'auth/login', login_data)
        if response and response.status_code == 200:
            data = response.json()
            if "token" in data:
                self.token = data["token"]  # Update token
                self.log_test_result("Admin Login", True, f"Login successful: {data['user']['email']}", data["user"])
                return True
        
        self.log_test_result("Admin Login", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_get_current_user(self):
        """Test get current user endpoint"""
        if not self.token:
            self.log_test_result("Get Current User", False, "Skipped - No token")
            return False
            
        response = self.make_request('GET', 'auth/me', auth_required=True)
        if response and response.status_code == 200:
            data = response.json()
            success = "id" in data and "email" in data
            message = f"Status: {response.status_code}, User: {data.get('email')}"
            self.log_test_result("Get Current User", success, message, data)
            return success
        
        self.log_test_result("Get Current User", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_get_menu(self):
        """Test get menu items"""
        response = self.make_request('GET', 'menu')
        if response and response.status_code == 200:
            data = response.json()
            success = isinstance(data, list) and len(data) > 0
            message = f"Status: {response.status_code}, Items count: {len(data) if isinstance(data, list) else 0}"
            self.log_test_result("Get Menu Items", success, message, {"items_count": len(data) if isinstance(data, list) else 0})
            return success
        
        self.log_test_result("Get Menu Items", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_create_menu_item(self):
        """Test create menu item"""
        if not self.token:
            self.log_test_result("Create Menu Item", False, "Skipped - No token")
            return False
            
        test_item = {
            "name": "Test Ikan Bakar",
            "description": "Ikan bakar test untuk testing API",
            "price": 25000,
            "image_url": "https://images.pexels.com/photos/6213713/pexels-photo-6213713.jpeg",
            "category": "Bakar",
            "is_featured": False
        }
        
        response = self.make_request('POST', 'menu', test_item, auth_required=True)
        if response and response.status_code == 200:
            data = response.json()
            if "id" in data:
                self.test_menu_id = data["id"]
                self.log_test_result("Create Menu Item", True, f"Created: {data['name']}", data)
                return True
        
        self.log_test_result("Create Menu Item", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_update_menu_item(self):
        """Test update menu item"""
        if not self.token or not self.test_menu_id:
            self.log_test_result("Update Menu Item", False, "Skipped - No token or menu item")
            return False
            
        update_data = {
            "name": "Updated Test Ikan Bakar",
            "price": 30000,
            "is_featured": True
        }
        
        response = self.make_request('PUT', f'menu/{self.test_menu_id}', update_data, auth_required=True)
        if response and response.status_code == 200:
            data = response.json()
            success = data.get("name") == "Updated Test Ikan Bakar" and data.get("price") == 30000
            self.log_test_result("Update Menu Item", success, f"Updated: {data.get('name')}", data)
            return success
        
        self.log_test_result("Update Menu Item", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_get_single_menu_item(self):
        """Test get single menu item"""
        if not self.test_menu_id:
            self.log_test_result("Get Single Menu Item", False, "Skipped - No menu item")
            return False
            
        response = self.make_request('GET', f'menu/{self.test_menu_id}')
        if response and response.status_code == 200:
            data = response.json()
            success = data.get("id") == self.test_menu_id
            message = f"Status: {response.status_code}, Item: {data.get('name')}"
            self.log_test_result("Get Single Menu Item", success, message, data)
            return success
        
        self.log_test_result("Get Single Menu Item", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_create_reservation(self):
        """Test create reservation"""
        tomorrow = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d")
        
        reservation_data = {
            "name": "John Doe Testing",
            "phone": "081234567890",
            "date": tomorrow,
            "time": "19:00",
            "guests": 4,
            "notes": "Test reservation for API testing"
        }
        
        response = self.make_request('POST', 'reservations', reservation_data)
        if response and response.status_code == 200:
            data = response.json()
            if "id" in data:
                self.test_reservation_id = data["id"]
                self.log_test_result("Create Reservation", True, f"Created reservation for {data['name']}", data)
                return True
        
        self.log_test_result("Create Reservation", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_get_reservations(self):
        """Test get reservations (admin only)"""
        if not self.token:
            self.log_test_result("Get Reservations", False, "Skipped - No token")
            return False
            
        response = self.make_request('GET', 'reservations', auth_required=True)
        if response and response.status_code == 200:
            data = response.json()
            success = isinstance(data, list)
            message = f"Status: {response.status_code}, Reservations count: {len(data) if isinstance(data, list) else 0}"
            self.log_test_result("Get Reservations", success, message, {"reservations_count": len(data) if isinstance(data, list) else 0})
            return success
        
        self.log_test_result("Get Reservations", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_update_reservation_status(self):
        """Test update reservation status"""
        if not self.token or not self.test_reservation_id:
            self.log_test_result("Update Reservation Status", False, "Skipped - No token or reservation")
            return False
            
        status_data = {"status": "confirmed"}
        
        response = self.make_request('PUT', f'reservations/{self.test_reservation_id}', status_data, auth_required=True)
        if response and response.status_code == 200:
            data = response.json()
            success = data.get("status") == "confirmed"
            self.log_test_result("Update Reservation Status", success, f"Status updated to: {data.get('status')}", data)
            return success
        
        self.log_test_result("Update Reservation Status", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_delete_menu_item(self):
        """Test delete menu item"""
        if not self.token or not self.test_menu_id:
            self.log_test_result("Delete Menu Item", False, "Skipped - No token or menu item")
            return False
            
        response = self.make_request('DELETE', f'menu/{self.test_menu_id}', auth_required=True)
        if response and response.status_code == 200:
            data = response.json()
            success = "deleted" in data.get("message", "").lower()
            self.log_test_result("Delete Menu Item", success, f"Deleted: {data.get('message')}", data)
            return success
        
        self.log_test_result("Delete Menu Item", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def test_delete_reservation(self):
        """Test delete reservation"""
        if not self.token or not self.test_reservation_id:
            self.log_test_result("Delete Reservation", False, "Skipped - No token or reservation")
            return False
            
        response = self.make_request('DELETE', f'reservations/{self.test_reservation_id}', auth_required=True)
        if response and response.status_code == 200:
            data = response.json()
            success = "deleted" in data.get("message", "").lower()
            self.log_test_result("Delete Reservation", success, f"Deleted: {data.get('message')}", data)
            return success
        
        self.log_test_result("Delete Reservation", False, f"Failed - Status: {response.status_code if response else 'No response'}")
        return False

    def run_all_tests(self):
        """Run comprehensive API test suite"""
        print("🚀 Starting Ikan Bakar Alin API Tests")
        print("=" * 50)
        
        # Basic connectivity and setup
        self.test_api_root()
        self.test_seed_data()
        
        # Authentication flow
        self.test_register_admin()
        self.test_login_admin()
        self.test_get_current_user()
        
        # Menu management
        self.test_get_menu()
        self.test_create_menu_item()
        self.test_update_menu_item()
        self.test_get_single_menu_item()
        
        # Reservation management
        self.test_create_reservation()
        self.test_get_reservations()
        self.test_update_reservation_status()
        
        # Cleanup
        self.test_delete_menu_item()
        self.test_delete_reservation()
        
        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        success_rate = (self.tests_passed / self.tests_run) * 100 if self.tests_run > 0 else 0
        print(f"📈 Success Rate: {success_rate:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️ Some tests failed")
            return 1

def main():
    """Main function to run tests"""
    tester = IkanBakarAlinAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())