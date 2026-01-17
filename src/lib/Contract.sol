// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SecureStudentVault {
    // ------------------------------------------------------------------
    // Types
    // ------------------------------------------------------------------
    
    struct File {
        string name;
        string cid;
        string category;
        uint256 timestamp;
        string description;
    }

    struct StudentProfile {
        string name;
        string rollnum;
        string phone;
        string dob;
        string otherInfo;
        uint256 registeredAt;
        bool registered;
    }

    // ------------------------------------------------------------------
    // State
    // ------------------------------------------------------------------

    // matches `admin()` view function in ABI (public gives us the getter)
    address public admin;

    // student address => profile
    mapping(address => StudentProfile) private profiles;

    // student address => list of files
    mapping(address => File[]) private filesOf;

    // list of all registered students
    address[] private allStudents;

    // ------------------------------------------------------------------
    // Events (must match ABI)
    // ------------------------------------------------------------------
    event FileAdded(address indexed student, string cid);
    event StudentRegistered(address indexed student);
    event StudentUpdated(address indexed student);

    // ------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------
    constructor() {
        admin = msg.sender;
    }

    // ------------------------------------------------------------------
    // Student management
    // ------------------------------------------------------------------

    function registerStudent(
        string calldata _name,
        string calldata _rollnum,
        string calldata _phone,
        string calldata _dob,
        string calldata _otherInfo
    ) external {
        StudentProfile storage p = profiles[msg.sender];
        require(!p.registered, "Already registered");

        p.name = _name;
        p.rollnum = _rollnum;
        p.phone = _phone;
        p.dob = _dob;
        p.otherInfo = _otherInfo;
        p.registeredAt = block.timestamp;
        p.registered = true;

        allStudents.push(msg.sender);

        emit StudentRegistered(msg.sender);
    }

    function updateStudent(
        string calldata _name,
        string calldata _rollnum,
        string calldata _phone,
        string calldata _dob,
        string calldata _otherInfo
    ) external {
        StudentProfile storage p = profiles[msg.sender];
        require(p.registered, "Not registered");

        p.name = _name;
        p.rollnum = _rollnum;
        p.phone = _phone;
        p.dob = _dob;
        p.otherInfo = _otherInfo;

        emit StudentUpdated(msg.sender);
    }

    function getMyProfile()
        external
        view
        returns (
            string memory name,
            string memory rollnum,
            string memory phone,
            string memory dob,
            string memory otherInfo,
            uint256 registeredAt
        )
    {
        StudentProfile storage p = profiles[msg.sender];
        require(p.registered, "Not registered");

        return (p.name, p.rollnum, p.phone, p.dob, p.otherInfo, p.registeredAt);
    }

    function getStudentPublic(address _addr)
        external
        view
        returns (
            string memory name,
            string memory rollnum,
            bool registered
        )
    {
        StudentProfile storage p = profiles[_addr];
        return (p.name, p.rollnum, p.registered);
    }

    function isProfileComplete(address _addr) external view returns (bool) {
        StudentProfile storage p = profiles[_addr];
        if (!p.registered) return false;

        // basic completeness check
        return
            bytes(p.name).length > 0 &&
            bytes(p.rollnum).length > 0 &&
            bytes(p.phone).length > 0 &&
            bytes(p.dob).length > 0;
    }

    function getAllStudents() external view returns (address[] memory) {
        return allStudents;
    }

    // ------------------------------------------------------------------
    // Files
    // ------------------------------------------------------------------

    function addFile(
        string calldata _name,
        string calldata _cid,
        string calldata _category,
        string calldata _description
    ) external {
        require(profiles[msg.sender].registered, "Not registered");

        filesOf[msg.sender].push(
            File({
                name: _name,
                cid: _cid,
                category: _category,
                timestamp: block.timestamp,
                description: _description
            })
        );

        emit FileAdded(msg.sender, _cid);
    }

    function getFiles(address _studentAddress)
        external
        view
        returns (File[] memory)
    {
        File[] storage stored = filesOf[_studentAddress];
        File[] memory result = new File[](stored.length);

        for (uint256 i = 0; i < stored.length; i++) {
            result[i] = stored[i];
        }

        return result;
    }
}
