import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchStudentProfile,
  removeStudentProfile,
} from '../../../redux/agencySlice/AddStudentSlice';
import {
  Table,
  Button,
  Popconfirm,
  Tag,
  message,
  Image,
  Tooltip,
  Spin,
  Space,
  Input,
  Card,
  Row,
  Col,
  Typography,
  Divider,
  Empty,
} from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
} from '@ant-design/icons';

const { Title } = Typography;
const safe = (v) => v || '--';
const renderArray = (arr) => (arr && arr.length ? arr.join(', ') : '--');

const Getallstudentprofile = ({ onEditStudent }) => {
  const dispatch = useDispatch();
  const { agencyStudentProfile: students, loading, error } = useSelector(
    (state) => state.agencyStudentProfile
  );

  // Search & filter state
  const [search, setSearch] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    dispatch(fetchStudentProfile());
  }, [dispatch]);

  useEffect(() => {
    // Trim the search input to remove leading/trailing spaces
    const trimmed = search.trim();
    if (!Array.isArray(students)) {
      setFilteredStudents([]);
      return;
    }
    // If search is empty after trimming, show all students
    if (!trimmed) {
      setFilteredStudents(students);
      return;
    }
    setFilteredStudents(
      students.filter((s) =>
        [s.fullName, s.mobile, s.email, s.guardianName]
          .map((x) => (x || '').replace(/\s+/g, '').toLowerCase())
          .some((field) => field.includes(trimmed.replace(/\s+/g, '').toLowerCase()))
      )
    );
  }, [students, search]);

  const handleDelete = async (id) => {
    try {
      await dispatch(removeStudentProfile({ id })).unwrap();
      message.success('Deleted successfully');
      dispatch(fetchStudentProfile());
    } catch (err) {
      message.error(err?.message || 'Delete failed');
    }
  };

  const renderFile = (url, type) => {
    if (!url) return '--';
    if (url.endsWith('.pdf')) {
      return (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Button
            icon={<EyeOutlined />}
            size="small"
            type="dashed"
            style={{ padding: '0 8px', height: 30 }}
          >
            View PDF
          </Button>
        </a>
      );
    }
    return (
      <Image
        width={50}
        src={url}
        alt={type}
        style={{ borderRadius: 6, border: '1px solid #eee' }}
        preview={{ mask: <EyeOutlined /> }}
        placeholder
      />
    );
  };

  const columns = [
    {
      title: 'Photo',
      dataIndex: 'photo',
      render: (photo) => renderFile(photo, 'Photo'),
      fixed: 'left',
      width: 80,
      align: 'center',
    },
    {
      title: 'Name',
      dataIndex: 'fullName',
      key: 'fullName',
      render: safe,
      width: 140,
      ellipsis: true,
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
    },
    { title: 'Guardian', dataIndex: 'guardianName', render: safe, width: 120 },
    {
      title: 'DOB',
      dataIndex: 'dob',
      width: 110,
      render: (v) => (v ? new Date(v).toLocaleDateString() : '--'),
      sorter: (a, b) => new Date(a.dob) - new Date(b.dob),
    },
    {
      title: 'Gender',
      dataIndex: 'gender',
      render: (v) =>
        v ? (
          <Tag color={v === 'Male' ? 'blue' : 'magenta'}>{v}</Tag>
        ) : (
          '--'
        ),
      width: 90,
    },
    { title: 'Mobile', dataIndex: 'mobile', render: safe, width: 120 },
    { title: 'Email', dataIndex: 'email', render: safe, width: 180, ellipsis: true },
    {
      title: 'Addresses',
      key: 'addresses',
      width: 200,
      render: (row) => (
        <div style={{ fontSize: 13 }}>
          <Tooltip title="Permanent Address">
            <div>
              <b>P:</b> {safe(row.permanentAddress)}
            </div>
          </Tooltip>
          <Tooltip title="Current Address">
            <div>
              <b>C:</b> {safe(row.currentAddress)}
            </div>
          </Tooltip>
        </div>
      ),
    },
    { title: 'Religion', dataIndex: 'religion', render: safe, width: 110 },
    { title: 'Marital', dataIndex: 'maritalStatus', render: safe, width: 100 },
    { title: 'Qualification', dataIndex: 'highestQualification', render: safe, width: 140 },
    {
      title: '10th/12th Marks',
      key: 'marks',
      width: 110,
      render: (row) => (
        <div style={{ fontSize: 13 }}>
          <div>
            <b>10th:</b> {safe(row.tenthMarks)}
          </div>
          <div>
            <b>12th:</b> {safe(row.twelfthMarks)}
          </div>
        </div>
      ),
    },
    { title: 'Diploma', dataIndex: 'diplomaDetails', render: safe, width: 110 },
    { title: 'Training Course', dataIndex: 'trainingCourse', render: safe, width: 120 },
    { title: 'Govt Project', dataIndex: 'govtProjectName', render: safe, width: 120 },
    {
      title: 'Batch',
      key: 'batch',
      width: 140,
      render: (row) => (
        <div style={{ fontSize: 13 }}>
          <div>
            <b>Start:</b> {row.batchStartDate ? new Date(row.batchStartDate).toLocaleDateString() : '--'}
          </div>
          <div>
            <b>End:</b> {row.batchEndDate ? new Date(row.batchEndDate).toLocaleDateString() : '--'}
          </div>
        </div>
      ),
    },
    {
      title: 'Employment Pref',
      key: 'employmentPref',
      width: 170,
      render: (row) => (
        <div style={{ fontSize: 13 }}>
          <div>
            <b>Sector:</b> {safe(row.preferredSector)}
          </div>
          <div>
            <b>Location:</b> {renderArray(row.preferredLocation)}
          </div>
        </div>
      ),
    },
    {
      title: 'Employment Status',
      dataIndex: 'employmentStatus',
      render: (v) =>
        v ? (
          <Tag
            color={
              v === 'Employed'
                ? 'green'
                : v === 'Unemployed'
                ? 'volcano'
                : 'blue'
            }
          >
            {v}
          </Tag>
        ) : (
          '--'
        ),
      width: 110,
    },
    {
      title: 'Languages',
      dataIndex: 'languages',
      render: (arr) =>
        arr && arr.length ? (
          <Space>
            {arr.map((lang) => (
              <Tag key={lang} color="geekblue">
                {lang}
              </Tag>
            ))}
          </Space>
        ) : (
          '--'
        ),
      width: 150,
    },
    {
      title: 'Computer Skills',
      dataIndex: 'computerSkills',
      width: 110,
      render: (v) => (v ? <Tag color="blue">Yes</Tag> : <Tag>No</Tag>),
    },
    {
      title: 'Aadhaar',
      dataIndex: 'aadhaarScan',
      render: (aadhaar) => renderFile(aadhaar, 'Aadhaar'),
      width: 90,
    },
    {
      title: 'Parent Contact',
      key: 'parentContact',
      width: 150,
      render: (row) =>
        row.parentContact ? (
          <div style={{ fontSize: 13 }}>
            <div>
              <b>Name:</b> {safe(row.parentContact.name)}
            </div>
            <div>
              <b>Phone:</b> {safe(row.parentContact.phone)}
            </div>
            <div>
              <b>Email:</b> {safe(row.parentContact.email)}
            </div>
          </div>
        ) : (
          '--'
        ),
    },
    {
      title: 'Selection',
      dataIndex: 'selectionStatus',
      width: 110,
      render: (v) => {
        let color = 'gold';
        if (v === 'selected') color = 'green';
        if (v === 'not selected') color = 'volcano';
        if (v === 'pending') color = 'blue';
        return (
          <Tag color={color} style={{ fontWeight: 'bold' }}>
            {v?.toUpperCase() || '--'}
          </Tag>
        );
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      fixed: 'right',
      width: 110,
      render: (row) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              icon={<EditOutlined />}
              type="primary"
              size="small"
              onClick={() => onEditStudent && onEditStudent(row)}
              shape="circle"
            />
          </Tooltip>
          <Popconfirm
            title="Delete student?"
            onConfirm={() => handleDelete(row._id)}
            okText="Yes"
            cancelText="No"
          >
            <Tooltip title="Delete">
              <Button
                icon={<DeleteOutlined />}
                danger
                type="primary"
                size="small"
                shape="circle"
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const dataSource = Array.isArray(filteredStudents)
    ? filteredStudents.map((s) => ({ key: s._id, ...s }))
    : [];

  return (
    <Card
      style={{
        borderRadius: 16,
        boxShadow: '0 3px 14px 0 rgba(0,0,0,0.09)',
        background: '#fafbfc',
        padding: "24px"
      }}
    >
      <Row align="middle" justify="space-between" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={3} style={{ margin: 0, letterSpacing: 1 }}>
            <span role="img" aria-label="students">
              🎓
            </span>{' '}
            Student Profiles
          </Title>
        </Col>
        <Col>
          <Space>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder="Search name, email, mobile, guardian…"
              style={{ width: 240 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="middle"
            />
            <Tooltip title="Refresh">
              <Button
                icon={<ReloadOutlined />}
                onClick={() => dispatch(fetchStudentProfile())}
              />
            </Tooltip>
          </Space>
        </Col>
      </Row>

      <Divider />

      {error && (
        <div style={{ color: 'red', marginBottom: 12, fontWeight: 'bold' }}>
          {error}
        </div>
      )}

      <Spin spinning={!!loading} tip="Loading students...">
        <div
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            boxShadow: '0 1px 6px 0 rgba(0,0,0,0.04)',
            background: '#fff',
          }}
        >
          <Table
            columns={columns}
            dataSource={dataSource}
            scroll={{ x: 2200 }}
            bordered
            pagination={{
              pageSize: 10,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} students`,
            }}
            size="middle"
            rowClassName={(_, idx) =>
              idx % 2 === 0 ? 'ant-table-row-striped' : ''
            }
            locale={{
              emptyText: <Empty description="No student profiles found." />,
            }}
          />
        </div>
      </Spin>

      <style>{`
        .ant-table-row-striped {
          background: #f6f8fa !important;
        }
      `}</style>
    </Card>
  );
};

export default Getallstudentprofile;
