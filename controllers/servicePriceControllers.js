const mongoose = require("mongoose");
const Category = require("../models/Category");
const Service = require("../models/Service");
const ServicePriceOption = require("../models/ServisePriceOption");
const { successResponse, errorResponse } = require("../utils/responceHandler");

exports.addService = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { serviceName, type, priceOptions } = req.body;
    if (!mongoose.isValidObjectId(categoryId)) {
      return errorResponse(res, 400, "Invalid category ID");
    }
    const category = await Category.findById(categoryId);
    if (!category) return errorResponse(res, 404, "Category not found");
    const service = await Service.create({ categoryId, serviceName, type });
    if (Array.isArray(priceOptions) && priceOptions.length > 0) {
      const priceDocs = priceOptions.map((p) => ({
        serviceId: service._id,
        duration: p.duration,
        price: p.price,
        type: p.type,
      }));
      await ServicePriceOption.insertMany(priceDocs);
    }
    successResponse(res, 201, "Service added successfully", {
      serviceId: service._id,
    });
  } catch (error) {
    console.log(error);
    errorResponse(
      res,
      500,
      "Something went wrong, Failed to add service",
      error
    );
  }
};

exports.getServices = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!mongoose.isValidObjectId(categoryId)) {
      return errorResponse(res, 400, "Invalid category ID");
    }
    const category = await Category.findById(categoryId);
    if (!category) return errorResponse(res, 404, "Category not found");
    const services = await Service.find({ categoryId });
    const result = await Promise.all(
      services.map(async (service) => {
        const priceOptions = await ServicePriceOption.find({
          serviceId: service._id,
        });
        return { ...service._doc, priceOptions };
      })
    );
    successResponse(res, 200, "Services fetched successfully", result);
  } catch (error) {
    console.log(error);
    errorResponse(
      res,
      500,
      "Something went wrong, Failed to fetch services",
      error
    );
  }
};

exports.updateService = async (req, res) => {
  try {
    const { categoryId, serviceId } = req.params;
    const { serviceName, type, priceOptions } = req.body;
    if (!mongoose.isValidObjectId(categoryId)) {
      return errorResponse(res, 400, "Invalid category ID");
    }
    if (!mongoose.isValidObjectId(serviceId)) {
      return errorResponse(res, 400, "Invalid service ID");
    }
    const category = await Category.findById(categoryId);
    if (!category) return errorResponse(res, 404, "Category not found");
    const service = await Service.findById(serviceId);
    if (!service) return errorResponse(res, 404, "Service not found");
    const updatedService = await Service.findOneAndUpdate(
      { _id: serviceId, categoryId },
      { serviceName, type },
      { new: true }
    );
    if (Array.isArray(priceOptions)) {
      for (const option of priceOptions) {
        if (option._id) {
          await ServicePriceOption.findByIdAndUpdate(
            option._id,
            {
              duration: option.duration,
              price: option.price,
              type: option.type,
            },
            { new: true }
          );
        } else {
          await ServicePriceOption.create({
            serviceId: service._id,
            duration: option.duration,
            price: option.price,
            type: option.type,
          });
        }
      }
    }
    successResponse(res, 200, "Service updated successfully", updatedService);
  } catch (error) {
    console.log(error);
    errorResponse(
      res,
      500,
      "Something went wrong, Failed to update service",
      error
    );
  }
};

exports.deleteService = async (req, res) => {
  try {
    const { categoryId, serviceId } = req.params;
    if (!mongoose.isValidObjectId(categoryId)) {
      return errorResponse(res, 400, "Invalid category ID");
    }
    if (!mongoose.isValidObjectId(serviceId)) {
      return errorResponse(res, 400, "Invalid service ID");
    }
    const category = await Category.findById(categoryId);
    if (!category) return errorResponse(res, 404, "Category not found");
    const service = await Service.findOneAndDelete({
      _id: serviceId,
      categoryId,
    });
    if (!service) {
      return errorResponse(res, 404, "Service not found in this category");
    }
    await ServicePriceOption.deleteMany({ serviceId });
    successResponse(
      res,
      200,
      "Service and its price options deleted successfully"
    );
  } catch (error) {
    console.log(error);
    errorResponse(
      res,
      500,
      "Something went wrong, Failed to delete service",
      error
    );
  }
};
