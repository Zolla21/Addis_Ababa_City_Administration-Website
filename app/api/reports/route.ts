import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionUser } from "@/lib/auth";

const ALLOWED_ROLES = [
  "SUPER_ADMIN",
  "PROJECT_MANAGER",
  "CONTENT_MANAGER",
  "SERVICE_OFFICER",
];

function getStartOfDay(date: Date) {
  const result = new Date(date);

  result.setHours(0, 0, 0, 0);

  return result;
}

function getEndOfDay(date: Date) {
  const result = new Date(date);

  result.setHours(23, 59, 59, 999);

  return result;
}

function getPeriodDates(
  period: string | null,
  from: string | null,
  to: string | null
) {
  const now = new Date();

  if (period === "today") {
    return {
      startDate: getStartOfDay(now),
      endDate: getEndOfDay(now),
    };
  }

  if (period === "month") {
    return {
      startDate: new Date(
        now.getFullYear(),
        now.getMonth(),
        1
      ),
      endDate: getEndOfDay(now),
    };
  }

  if (period === "3months") {
    return {
      startDate: new Date(
        now.getFullYear(),
        now.getMonth() - 2,
        1
      ),
      endDate: getEndOfDay(now),
    };
  }

  if (period === "6months") {
    return {
      startDate: new Date(
        now.getFullYear(),
        now.getMonth() - 5,
        1
      ),
      endDate: getEndOfDay(now),
    };
  }

  if (period === "year") {
    return {
      startDate: new Date(
        now.getFullYear(),
        0,
        1
      ),
      endDate: getEndOfDay(now),
    };
  }

  if (period === "custom" && from && to) {
    const customStart = new Date(`${from}T00:00:00`);
    const customEnd = new Date(`${to}T23:59:59.999`);

    if (
      !Number.isNaN(customStart.getTime()) &&
      !Number.isNaN(customEnd.getTime()) &&
      customStart <= customEnd
    ) {
      return {
        startDate: customStart,
        endDate: customEnd,
      };
    }
  }

  return {
    startDate: null,
    endDate: null,
  };
}

export async function GET(request: NextRequest) {
  try {
    const user = await getSessionUser();

    if (!user || !ALLOWED_ROLES.includes(user.role)) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const searchParams =
      request.nextUrl.searchParams;

    const period =
      searchParams.get("period");

    const from =
      searchParams.get("from");

    const to =
      searchParams.get("to");

    const {
      startDate,
      endDate,
    } = getPeriodDates(
      period,
      from,
      to
    );

    const dateFilter =
      startDate && endDate
        ? {
            gte: startDate,
            lte: endDate,
          }
        : undefined;

    const [
      totalServices,
      activeServices,
      totalProjects,
      projectStatus,
      totalNews,
      newsStatus,
      totalUsers,
      activeUsers,
      inactiveUsers,
      serviceCategories,
      totalRequests,
      requestStatus,
      requestPriority,
      requestTypes,
      allRequestDates,
      recentRequests,
      recentNews,
      recentProjects,
      recentReports,
    ] = await Promise.all([
      prisma.citizenService.count({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
      }),

      prisma.citizenService.count({
        where: {
          status: "ACTIVE",
          ...(dateFilter
            ? {
                createdAt: dateFilter,
              }
            : {}),
        },
      }),

      prisma.project.count({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
      }),

      prisma.project.groupBy({
        by: ["status"],
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        _count: {
          _all: true,
        },
      }),

      prisma.news.count({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
      }),

      prisma.news.groupBy({
        by: ["status"],
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        _count: {
          _all: true,
        },
      }),

      prisma.user.count({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
      }),

      prisma.user.count({
        where: {
          status: "Active",
          ...(dateFilter
            ? {
                createdAt: dateFilter,
              }
            : {}),
        },
      }),

      prisma.user.count({
        where: {
          status: {
            not: "Active",
          },
          ...(dateFilter
            ? {
                createdAt: dateFilter,
              }
            : {}),
        },
      }),

      prisma.citizenService.groupBy({
        by: ["category"],
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        _count: {
          _all: true,
        },
      }),

      prisma.contactMessage.count({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
      }),

      prisma.contactMessage.groupBy({
        by: ["status"],
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        _count: {
          _all: true,
        },
      }),

      prisma.contactMessage.groupBy({
        by: ["priority"],
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        _count: {
          _all: true,
        },
      }),

      prisma.contactMessage.groupBy({
        by: ["requestType"],
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        _count: {
          _all: true,
        },
      }),

      prisma.contactMessage.findMany({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        select: {
          createdAt: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      }),

      prisma.contactMessage.findMany({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        select: {
          id: true,
          name: true,
          subject: true,
          requestType: true,
          status: true,
          priority: true,
          createdAt: true,
        },
      }),

      prisma.news.findMany({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        select: {
          id: true,
          title: true,
          status: true,
          createdAt: true,
        },
      }),

      prisma.project.findMany({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        select: {
          id: true,
          title: true,
          status: true,
          createdAt: true,
        },
      }),

      prisma.report.findMany({
        where: dateFilter
          ? {
              createdAt: dateFilter,
            }
          : undefined,
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        select: {
          id: true,
          title: true,
          type: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    const serviceCategoryReport =
      serviceCategories.map((item) => ({
        category:
          item.category ||
          "Uncategorized",
        total: item._count._all,
      }));

    const projectStatusReport =
      projectStatus.map((item) => ({
        status: item.status,
        total: item._count._all,
      }));

    const newsStatusReport =
      newsStatus.map((item) => ({
        status: item.status,
        total: item._count._all,
      }));

    const requestStatusReport =
      requestStatus.map((item) => ({
        status: item.status,
        total: item._count._all,
      }));

    const requestPriorityReport =
      requestPriority.map((item) => ({
        priority: item.priority,
        total: item._count._all,
      }));

    const requestTypeReport =
      requestTypes.map((item) => ({
        requestType:
          item.requestType,
        total: item._count._all,
      }));

    /*
     * Monthly request trend.
     */

    const trendStart =
      startDate ||
      new Date(
        new Date().getFullYear(),
        new Date().getMonth() - 11,
        1
      );

    const trendEnd =
      endDate ||
      new Date();

    const monthCount =
      Math.max(
        1,
        (trendEnd.getFullYear() -
          trendStart.getFullYear()) *
          12 +
          (trendEnd.getMonth() -
            trendStart.getMonth()) +
          1
      );

    const monthlyRequestTrend =
      Array.from(
        {
          length: Math.min(
            monthCount,
            12
          ),
        },
        (_, index) => {
          const date = new Date(
            trendEnd.getFullYear(),
            trendEnd.getMonth() -
              (Math.min(
                monthCount,
                12
              ) -
                1 -
                index),
            1
          );

          return {
            year: date.getFullYear(),
            month: date.getMonth(),
            label:
              date.toLocaleString(
                "en-US",
                {
                  month: "short",
                }
              ),
            total: 0,
          };
        }
      );

    allRequestDates.forEach(
      (request) => {
        const requestDate =
          new Date(
            request.createdAt
          );

        const matchingMonth =
          monthlyRequestTrend.find(
            (item) =>
              item.year ===
                requestDate.getFullYear() &&
              item.month ===
                requestDate.getMonth()
          );

        if (matchingMonth) {
          matchingMonth.total += 1;
        }
      }
    );

    /*
     * Recent activity.
     */

    const activity = [
      ...recentRequests.map(
        (item) => ({
          id: `request-${item.id}`,
          type: "Service Request",
          title: item.subject,
          description: `${item.name} submitted a ${item.requestType
            .toLowerCase()
            .replaceAll("_", " ")}.`,
          status: item.status,
          createdAt:
            item.createdAt,
        })
      ),

      ...recentNews.map(
        (item) => ({
          id: `news-${item.id}`,
          type: "News",
          title: item.title,
          description: `News content status: ${item.status}.`,
          status: item.status,
          createdAt:
            item.createdAt,
        })
      ),

      ...recentProjects.map(
        (item) => ({
          id: `project-${item.id}`,
          type: "Project",
          title: item.title,
          description: `Project status: ${item.status}.`,
          status: item.status,
          createdAt:
            item.createdAt,
        })
      ),

      ...recentReports.map(
        (item) => ({
          id: `report-${item.id}`,
          type: "Report",
          title: item.title,
          description: `${item.type} report.`,
          status: item.status,
          createdAt:
            item.createdAt,
        })
      ),
    ]
      .sort(
        (a, b) =>
          new Date(
            b.createdAt
          ).getTime() -
          new Date(
            a.createdAt
          ).getTime()
      )
      .slice(0, 10);

    return NextResponse.json({
      success: true,

      period: {
        name:
          period ||
          "all",
        from:
          startDate
            ? startDate.toISOString()
            : null,
        to:
          endDate
            ? endDate.toISOString()
            : null,
      },

      overview: {
        totalServices,
        activeServices,
        inactiveServices:
          totalServices -
          activeServices,

        totalProjects,

        totalNews,

        totalUsers,
        activeUsers,
        inactiveUsers,

        totalRequests,
      },

      projectStatusReport,

      newsStatusReport,

      serviceCategoryReport,

      requestStatusReport,

      requestPriorityReport,

      requestTypeReport,

      monthlyRequestTrend,

      activity,
    });
  } catch (error) {
    console.error(
      "GET ADMINISTRATION REPORTS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to load administration reports.",
      },
      { status: 500 }
    );
  }
}