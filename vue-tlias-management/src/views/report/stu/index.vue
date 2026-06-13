<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import * as echarts from "echarts";
import {
  queryStudentCountDataApi,
  queryEmpGenderDataApi,
  queryStudentDegreeDataApi,
  queryEmpJobDataApi,
} from "@/api/report";

const chartInstances = [];

// 窗口 resize 时重绘所有图表
const handleResize = () => {
  chartInstances.forEach((c) => c?.resize());
};

onMounted(() => {
  loadStudentCountChart();
  loadDegreeChart();
  loadEmpJobChart();
  loadEmpGenderChart();
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  window.removeEventListener("resize", handleResize);
  chartInstances.forEach((c) => c?.dispose());
});

// 班级人数统计
const loadStudentCountChart = async () => {
  const result = await queryStudentCountDataApi();
  if (!result.code) return;
  const clazzList = result.data.clazzList;
  const dataList = result.data.dataList;
  initStudentCountChart(clazzList, dataList);
};

// 学员学历统计
const loadDegreeChart = async () => {
  const result = await queryStudentDegreeDataApi();
  if (!result.code) return;
  initDegreeChart(result.data.data);
};

// 教师职位统计
const loadEmpJobChart = async () => {
  const result = await queryEmpJobDataApi();
  if (!result.code) return;
  initEmpJobChart(result.data.jobList, result.data.dataList);
};

// 教师性别统计
const loadEmpGenderChart = async () => {
  const result = await queryEmpGenderDataApi();
  if (!result.code) return;
  initEmpGenderChart(result.data);
};

function initStudentCountChart(clazzList, dataList) {
  const chart = echarts.init(document.getElementById("container1"));
  chartInstances.push(chart);
  chart.setOption({
    title: {
      text: "班级人数统计",
      textStyle: { fontSize: 20 },
      left: "center",
    },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    tooltip: {},
    xAxis: { data: clazzList },
    yAxis: {},
    series: [
      {
        name: "人数",
        type: "bar",
        data: dataList,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
            { offset: 0, color: "#ffbf61" },
            { offset: 1, color: "#dd5f85" },
          ]),
        },
      },
    ],
  });
}

function initDegreeChart(degreeDataList) {
  const chart = echarts.init(document.getElementById("container2"));
  chartInstances.push(chart);
  chart.setOption({
    title: {
      text: "学员学历统计",
      textStyle: { fontSize: 20 },
      left: "center",
    },
    tooltip: { trigger: "item" },
    legend: { top: "10%", left: "center" },
    series: [
      {
        name: "学历",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        top: "5%",
        itemStyle: { borderRadius: 5, borderColor: "#fff", borderWidth: 2 },
        label: { show: false, position: "center" },
        emphasis: { label: { show: true, fontSize: 20, fontWeight: "bold" } },
        data: degreeDataList,
      },
    ],
  });
}

function initEmpJobChart(jobList, dataList) {
  const chart = echarts.init(document.getElementById("container3"));
  chartInstances.push(chart);
  chart.setOption({
    title: {
      text: "教师职位分布",
      textStyle: { fontSize: 20 },
      left: "center",
    },
    tooltip: { trigger: "item" },
    legend: { top: "10%", left: "center" },
    series: [
      {
        name: "人数",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        top: "5%",
        itemStyle: { borderRadius: 5, borderColor: "#fff", borderWidth: 2 },
        label: { show: true },
        emphasis: { label: { show: true, fontSize: 18, fontWeight: "bold" } },
        data: jobList.map((name, i) => ({ name, value: dataList[i] })),
      },
    ],
  });
}

function initEmpGenderChart(genderDataList) {
  const chart = echarts.init(document.getElementById("container4"));
  chartInstances.push(chart);
  chart.setOption({
    title: {
      text: "教师性别分布",
      textStyle: { fontSize: 20 },
      left: "center",
    },
    tooltip: { trigger: "item" },
    legend: { top: "10%", left: "center" },
    series: [
      {
        name: "性别",
        type: "pie",
        radius: "70%",
        top: "5%",
        itemStyle: { borderRadius: 5, borderColor: "#fff", borderWidth: 2 },
        label: { show: true },
        emphasis: { label: { show: true, fontSize: 18, fontWeight: "bold" } },
        data: genderDataList,
      },
    ],
  });
}
</script>

<template>
  <div class="report_grid">
    <div class="report_container" id="container1"></div>
    <div class="report_container" id="container2"></div>
    <div class="report_container" id="container3"></div>
    <div class="report_container" id="container4"></div>
  </div>
</template>

<style scoped>
.report_grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.report_container {
  width: 100%;
  height: 380px;
  border: 1px solid #e1ebe7;
  border-radius: 8px;
  background: #fff;
}
</style>
